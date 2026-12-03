-- 내 크리스마스 트리(/playground/my-tree) — 만든 사람이 남긴 트리 하나를 링크로 보여 준다.
--
-- 트리 하나 = 오려 낸 사람 그림(작은 webp/png data URL) + 이름 + 한마디. 원본 사진은 안 받는다.
-- 표는 아무도 직접 못 읽고 못 쓴다(RLS 켜고 정책 없음). 브라우저는 아래 두 함수로만 만난다.
--   my_tree_create(img, name, msg) — 넣고 링크 id(10자)를 돌려준다.
--     한도: IP 당 시간당 20개(limit) + 하루 1500개·전체 150MB(full).
--     IP 헤더(x-forwarded-for)는 보내는 쪽이 꾸밀 수 있어서 IP 한도만으로는 못 막는다 —
--     DB(무료 500MB)를 같이 쓰는 다른 기능이 쓰기 실패하지 않도록 전체 상한을 따로 둔다.
--   my_tree_get(id)                — 2027-01-31(KST)까지만 돌려준다. 그 뒤엔 null, 표는 그 뒤에 지운다.

create table if not exists public.my_trees (
  id         text        primary key check (id ~ '^[2-9A-HJKMNP-Z]{10}$'),
  img        text        not null check (char_length(img) <= 140000 and img ~ '^data:image/(webp|png);base64,'),
  name       text        not null default '' check (char_length(name) <= 12),
  msg        text        not null default '' check (char_length(msg) <= 80),
  ip         text,
  created_at timestamptz not null default now()
);

create index if not exists my_trees_ip_created_idx on public.my_trees (ip, created_at);

alter table public.my_trees enable row level security;

create or replace function public.my_tree_create(p_img text, p_name text, p_msg text)
returns text
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_alpha constant text := '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
  v_headers json := coalesce(nullif(current_setting('request.headers', true), ''), '{}')::json;
  v_ip text := coalesce(
    v_headers ->> 'cf-connecting-ip',
    split_part(coalesce(v_headers ->> 'x-forwarded-for', ''), ',', 1)
  );
  v_id text;
  v_bytes bytea;
  v_pick int[] := array[0, 1, 2, 3, 4, 5, 10, 11, 12, 13];
  i int;
begin
  if now() >= timestamptz '2027-02-01 00:00:00+09' then
    raise exception 'closed';
  end if;
  v_ip := nullif(trim(v_ip), '');

  -- 개수를 센 뒤 넣기까지 같은 IP 의 동시 요청이 끼어들지 못하게(전체 한도도 같은 잠금으로)
  perform pg_advisory_xact_lock(hashtext('my_trees'));

  if (select count(*) from public.my_trees where created_at > now() - interval '1 day') >= 1500
     or (select coalesce(sum(octet_length(img)), 0) from public.my_trees) >= 150 * 1024 * 1024 then
    raise exception 'full';
  end if;

  if v_ip is not null and (
    select count(*) from public.my_trees
    where ip = v_ip and created_at > now() - interval '1 hour'
  ) >= 20 then
    raise exception 'limit';
  end if;

  loop
    v_bytes := uuid_send(gen_random_uuid());
    v_id := '';
    foreach i in array v_pick loop
      v_id := v_id || substr(v_alpha, 1 + get_byte(v_bytes, i) % 31, 1);
    end loop;
    begin
      insert into public.my_trees (id, img, name, msg, ip)
      values (v_id, p_img, coalesce(p_name, ''), coalesce(p_msg, ''), v_ip);
      return v_id;
    exception when unique_violation then
      -- 31^10 이라 거의 없지만, 겹치면 다시 뽑는다
    end;
  end loop;
end;
$$;

create or replace function public.my_tree_get(p_id text)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object('img', t.img, 'name', t.name, 'msg', t.msg)
  from public.my_trees t
  where t.id = p_id
    and now() < timestamptz '2027-02-01 00:00:00+09';
$$;

revoke all on function public.my_tree_create(text, text, text) from public;
revoke all on function public.my_tree_get(text) from public;
grant execute on function public.my_tree_create(text, text, text) to anon, authenticated;
grant execute on function public.my_tree_get(text) to anon, authenticated;
