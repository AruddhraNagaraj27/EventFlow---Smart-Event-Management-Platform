-- =====================================================
-- Event Planning Management System - Database Schema
-- =====================================================
-- Run this SQL in your Supabase SQL Editor to create all tables
--
-- This creates: events, expenses, team_members, venues, venue_bookings
-- with proper Row Level Security policies

-- =====================================================
-- 1. EVENTS TABLE
-- =====================================================

CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  description text DEFAULT '',
  event_date timestamptz NOT NULL,
  event_type text NOT NULL,
  guest_count integer NOT NULL DEFAULT 0,
  budget numeric(10,2) NOT NULL DEFAULT 0,
  spent numeric(10,2) NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'planning',
  venue_id uuid,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE events ENABLE ROW LEVEL SECURITY;

-- Events policies
CREATE POLICY "Users can view own events"
  ON events FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own events"
  ON events FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own events"
  ON events FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own events"
  ON events FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS events_user_id_idx ON events(user_id);
CREATE INDEX IF NOT EXISTS events_event_date_idx ON events(event_date);

-- =====================================================
-- 2. EXPENSES TABLE
-- =====================================================

CREATE TABLE IF NOT EXISTS expenses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id uuid REFERENCES events(id) ON DELETE CASCADE NOT NULL,
  category text NOT NULL,
  description text NOT NULL,
  amount numeric(10,2) NOT NULL,
  date date NOT NULL,
  is_paid boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE expenses ENABLE ROW LEVEL SECURITY;

-- Expenses policies
CREATE POLICY "Users can view expenses for their events"
  ON expenses FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM events
      WHERE events.id = expenses.event_id
      AND events.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create expenses for their events"
  ON expenses FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM events
      WHERE events.id = expenses.event_id
      AND events.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update expenses for their events"
  ON expenses FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM events
      WHERE events.id = expenses.event_id
      AND events.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM events
      WHERE events.id = expenses.event_id
      AND events.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete expenses for their events"
  ON expenses FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM events
      WHERE events.id = expenses.event_id
      AND events.user_id = auth.uid()
    )
  );

-- Create indexes
CREATE INDEX IF NOT EXISTS expenses_event_id_idx ON expenses(event_id);

-- =====================================================
-- 3. TEAM MEMBERS TABLE
-- =====================================================

CREATE TABLE IF NOT EXISTS team_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  role text NOT NULL,
  status text NOT NULL DEFAULT 'active',
  events_assigned uuid[] DEFAULT '{}',
  joined_date date NOT NULL DEFAULT CURRENT_DATE,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;

-- Team members policies
CREATE POLICY "Users can view own team members"
  ON team_members FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own team members"
  ON team_members FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own team members"
  ON team_members FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own team members"
  ON team_members FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes
CREATE INDEX IF NOT EXISTS team_members_user_id_idx ON team_members(user_id);

-- =====================================================
-- 4. VENUES TABLE (Public Catalog)
-- =====================================================

CREATE TABLE IF NOT EXISTS venues (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  capacity integer NOT NULL,
  price_per_hour numeric(10,2) NOT NULL,
  location text NOT NULL,
  amenities text[] DEFAULT '{}',
  image_url text NOT NULL,
  available boolean DEFAULT true,
  rating numeric(2,1) DEFAULT 4.5,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE venues ENABLE ROW LEVEL SECURITY;

-- Venues policies (public read)
CREATE POLICY "Anyone can view available venues"
  ON venues FOR SELECT
  TO authenticated
  USING (true);

-- =====================================================
-- 5. VENUE BOOKINGS TABLE
-- =====================================================

CREATE TABLE IF NOT EXISTS venue_bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  venue_id uuid REFERENCES venues(id) ON DELETE CASCADE NOT NULL,
  event_id uuid REFERENCES events(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  date date NOT NULL,
  start_time time NOT NULL,
  end_time time NOT NULL,
  total_cost numeric(10,2) NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE venue_bookings ENABLE ROW LEVEL SECURITY;

-- Venue bookings policies
CREATE POLICY "Users can view own bookings"
  ON venue_bookings FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own bookings"
  ON venue_bookings FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own bookings"
  ON venue_bookings FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own bookings"
  ON venue_bookings FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes
CREATE INDEX IF NOT EXISTS venue_bookings_user_id_idx ON venue_bookings(user_id);
CREATE INDEX IF NOT EXISTS venue_bookings_venue_id_idx ON venue_bookings(venue_id);
CREATE INDEX IF NOT EXISTS venue_bookings_event_id_idx ON venue_bookings(event_id);

-- =====================================================
-- 6. INSERT SAMPLE VENUES
-- =====================================================

INSERT INTO venues (name, description, capacity, price_per_hour, location, amenities, image_url, available, rating) VALUES
  ('Grand Ballroom', 'Elegant ballroom perfect for weddings and corporate events', 300, 5000, 'Mumbai, Maharashtra', '{"WiFi", "Parking", "Catering", "Audio/Visual", "Air Conditioning"}', 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg', true, 4.8),
  ('Conference Center', 'Modern conference facility with state-of-the-art technology', 150, 3500, 'Delhi, NCR', '{"WiFi", "Projector", "Parking", "Coffee Service"}', 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg', true, 4.6),
  ('Garden Pavilion', 'Beautiful outdoor venue surrounded by lush gardens', 200, 4000, 'Bangalore, Karnataka', '{"Garden Setting", "Parking", "Catering", "Photography Area"}', 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg', true, 4.9),
  ('Rooftop Terrace', 'Stunning rooftop venue with city skyline views', 100, 6000, 'Pune, Maharashtra', '{"City View", "Bar Service", "WiFi", "Valet Parking"}', 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg', false, 4.7),
  ('Heritage Palace', 'Royal palace venue with traditional Indian architecture', 500, 8000, 'Jaipur, Rajasthan', '{"Heritage Setting", "Royal Decor", "Traditional Catering", "Photography", "Valet Parking"}', 'https://images.pexels.com/photos/1586298/pexels-photo-1586298.jpeg', true, 4.9),
  ('Beachside Resort', 'Luxury beachfront venue with ocean views', 250, 7500, 'Goa', '{"Beach Access", "Ocean View", "Water Sports", "Spa Services", "Parking"}', 'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg', true, 4.8),
  ('Mountain Resort', 'Scenic mountain venue perfect for destination weddings', 180, 6500, 'Shimla, Himachal Pradesh', '{"Mountain View", "Adventure Activities", "Bonfire Area", "Spa", "Parking"}', 'https://images.pexels.com/photos/457882/pexels-photo-457882.jpeg', true, 4.7),
  ('Urban Loft', 'Modern industrial-style venue in the heart of the city', 120, 4500, 'Hyderabad, Telangana', '{"Industrial Decor", "WiFi", "Sound System", "Lighting", "Parking"}', 'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg', true, 4.6),
  ('Lakeside Pavilion', 'Serene lakeside venue with natural beauty', 200, 5500, 'Udaipur, Rajasthan', '{"Lake View", "Boat Rides", "Garden Setting", "Photography", "Catering"}', 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg', true, 4.8),
  ('Corporate Hub', 'Professional venue for corporate events and conferences', 300, 4000, 'Chennai, Tamil Nadu', '{"Business Center", "WiFi", "Projectors", "Catering", "Parking"}', 'https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg', true, 4.5),
  ('Art Gallery Venue', 'Sophisticated art gallery space for elegant events', 80, 5000, 'Kolkata, West Bengal', '{"Art Displays", "Ambient Lighting", "WiFi", "Catering", "Valet Service"}', 'https://images.pexels.com/photos/1709003/pexels-photo-1709003.jpeg', false, 4.9),
  ('Farmhouse Retreat', 'Rustic farmhouse venue with countryside charm', 150, 3500, 'Lonavala, Maharashtra', '{"Farm Setting", "Outdoor Games", "BBQ Area", "Swimming Pool", "Parking"}', 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg', true, 4.6)
ON CONFLICT DO NOTHING;
