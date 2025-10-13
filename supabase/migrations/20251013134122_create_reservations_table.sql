/*
  # Create reservations table

  1. New Tables
    - `reservations`
      - `id` (uuid, primary key) - Unique identifier for each reservation
      - `user_id` (uuid, foreign key) - References auth.users
      - `guest_name` (text) - Name of the guest
      - `check_in` (date) - Check-in date
      - `check_out` (date) - Check-out date
      - `room_type` (text) - Type of room (standard, deluxe, suite, presidential)
      - `created_at` (timestamptz) - Timestamp when reservation was created

  2. Security
    - Enable RLS on `reservations` table
    - Add policy for authenticated users to view their own reservations
    - Add policy for authenticated users to create their own reservations
    - Add policy for authenticated users to update their own reservations
    - Add policy for authenticated users to delete their own reservations
*/

CREATE TABLE IF NOT EXISTS reservations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  guest_name text NOT NULL,
  check_in date NOT NULL,
  check_out date NOT NULL,
  room_type text NOT NULL DEFAULT 'standard',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own reservations"
  ON reservations
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own reservations"
  ON reservations
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own reservations"
  ON reservations
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own reservations"
  ON reservations
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);
