/*
  # Healthcare Provider Signup System

  ## Overview
  This migration creates the infrastructure for healthcare providers to sign up
  and offer their services through the MEDEasy Africa platform.

  ## New Tables
  
  ### `healthcare_provider_signups`
  Stores applications from healthcare providers who want to join the platform.
  
  **Columns:**
  - `id` (uuid, primary key) - Unique identifier for each signup
  - `created_at` (timestamptz) - Timestamp when the signup was submitted
  - `updated_at` (timestamptz) - Timestamp when the signup was last updated
  - `full_name` (text) - Provider's full legal name
  - `email` (text) - Provider's email address
  - `phone` (text) - Provider's phone number
  - `profession_type` (text) - Type of healthcare profession (Doctor, Nurse, Midwife, etc.)
  - `registration_number` (text) - Professional registration number from regulatory body
  - `regulatory_body` (text) - Regulatory body that issued the registration (NMA, MDCN, NMCN, etc.)
  - `years_of_experience` (integer) - Number of years of professional experience
  - `specialization` (text) - Area of specialization or expertise (optional)
  - `current_location` (text) - Current work location or city
  - `availability` (text) - Availability for home visits/consultations
  - `additional_info` (text) - Any additional information the provider wants to share
  - `status` (text) - Application status (pending, approved, rejected)
  
  ## Security
  - Enable Row Level Security (RLS) on the table
  - Allow public insert access for new signups (anyone can apply)
  - Only authenticated admins can view and update signups
*/

-- Create the healthcare_provider_signups table
CREATE TABLE IF NOT EXISTS healthcare_provider_signups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  profession_type text NOT NULL,
  registration_number text NOT NULL,
  regulatory_body text NOT NULL,
  years_of_experience integer DEFAULT 0,
  specialization text,
  current_location text NOT NULL,
  availability text,
  additional_info text,
  status text DEFAULT 'pending'
);

-- Enable Row Level Security
ALTER TABLE healthcare_provider_signups ENABLE ROW LEVEL SECURITY;

-- Allow anyone to submit a signup (insert)
CREATE POLICY "Anyone can submit healthcare provider signup"
  ON healthcare_provider_signups
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Only authenticated users can view signups (for admin dashboard in future)
CREATE POLICY "Authenticated users can view signups"
  ON healthcare_provider_signups
  FOR SELECT
  TO authenticated
  USING (true);

-- Only authenticated users can update signups (for admin review)
CREATE POLICY "Authenticated users can update signups"
  ON healthcare_provider_signups
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create index on email for quick lookups
CREATE INDEX IF NOT EXISTS idx_healthcare_provider_signups_email 
  ON healthcare_provider_signups(email);

-- Create index on status for filtering
CREATE INDEX IF NOT EXISTS idx_healthcare_provider_signups_status 
  ON healthcare_provider_signups(status);

-- Create index on created_at for sorting
CREATE INDEX IF NOT EXISTS idx_healthcare_provider_signups_created_at 
  ON healthcare_provider_signups(created_at DESC);