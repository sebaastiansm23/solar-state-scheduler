-- Run this entire file in the Supabase SQL Editor (Dashboard → SQL Editor → New query → paste → Run)

CREATE TABLE public.profiles (
  id uuid primary key references auth.users on delete cascade,
  name text not null,
  role text not null check (role in ('admin', 'caller', 'closer')),
  color text,
  active boolean default true,
  created_at timestamptz default now()
);

CREATE TABLE public.appointment_notes (
  id uuid primary key default gen_random_uuid(),
  appointment_id uuid,
  author_id uuid references public.profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz default now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointment_notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Any authenticated user can SELECT all profiles"
  ON public.profiles
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can INSERT appointment_notes"
  ON public.appointment_notes
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can SELECT all appointment_notes"
  ON public.appointment_notes
  FOR SELECT
  TO authenticated
  USING (true);