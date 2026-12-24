-- Workflow schema: apply only after review and isolated testing.
-- No change to the public content schema or existing RLS policies.
begin;
create table public.iti_drafts (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null default auth.uid(),
 source_id text,
 base_updated_at timestamptz,
 kind text not null check (kind in ('news','people','students','awards','programs','plans','media','videos','about','history','stats','settings')),
 position integer not null,
 "values" jsonb not null check (jsonb_typeof("values")='object' and octet_length("values"::text)<=1048576),
 updated_at timestamptz not null default now(),
 check ((source_id is null) = (base_updated_at is null))
);
alter table public.iti_drafts enable row level security;
revoke all on public.iti_drafts from public, anon, authenticated;
grant select,insert,update,delete on public.iti_drafts to authenticated;
create policy own_drafts on public.iti_drafts for all to authenticated
 using (owner_id=(select auth.uid()) and ((select private.iti_role()) in ('owner','admin') or (kind<>'settings' and (select private.iti_role())='editor')))
 with check (owner_id=(select auth.uid()) and ((select private.iti_role()) in ('owner','admin') or (kind<>'settings' and (select private.iti_role())='editor')));
create index iti_drafts_owner_updated on public.iti_drafts(owner_id,updated_at desc);
create trigger iti_draft_stamp before insert or update on public.iti_drafts for each row execute function private.iti_stamp();

create table public.iti_content_log (
 event_id uuid primary key default gen_random_uuid(),
 content_id text not null,
 kind text not null,
 previous_kind text,
 operation text not null check (operation in ('INSERT','UPDATE','DELETE')),
 actor_id uuid,
 occurred_at timestamptz not null default clock_timestamp(),
 old_record jsonb,
 new_record jsonb
);
alter table public.iti_content_log enable row level security;
revoke all on public.iti_content_log from public, anon, authenticated;
grant select on public.iti_content_log to authenticated;
create policy read_content_log on public.iti_content_log for select to authenticated
 using ((select private.iti_role()) in ('owner','admin') or ((select private.iti_role())='editor' and kind<>'settings' and coalesce(previous_kind,'')<>'settings'));
create index iti_content_log_recent on public.iti_content_log(occurred_at desc,event_id);
create index iti_content_log_record on public.iti_content_log(content_id,occurred_at desc,event_id);
create function private.iti_log_content() returns trigger
 language plpgsql security definer set search_path = ''
 as $$
 begin
  if TG_OP='INSERT' then
   insert into public.iti_content_log(content_id,kind,operation,actor_id,new_record)
    values(new.id,new.kind,TG_OP,auth.uid(),to_jsonb(new));
  elsif TG_OP='UPDATE' then
   insert into public.iti_content_log(content_id,kind,previous_kind,operation,actor_id,old_record,new_record)
    values(new.id,new.kind,old.kind,TG_OP,auth.uid(),to_jsonb(old),to_jsonb(new));
  elsif TG_OP='DELETE' then
   insert into public.iti_content_log(content_id,kind,previous_kind,operation,actor_id,old_record)
    values(old.id,old.kind,old.kind,TG_OP,auth.uid(),to_jsonb(old));
  end if;
  return null;
 end;
 $$;
revoke all on function private.iti_log_content() from public,anon,authenticated;
create trigger iti_content_log_trigger after insert or update or delete on public.iti_content
 for each row execute function private.iti_log_content();
commit;
