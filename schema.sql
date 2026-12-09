-- Schéma pour Coop Ivoire Manager

-- Profils utilisateurs
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT,
  role TEXT DEFAULT 'member', -- member, manager, buyer
  phone TEXT,
  language TEXT DEFAULT 'fr',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Registre des membres
CREATE TABLE IF NOT EXISTS members (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  member_number TEXT UNIQUE,
  full_name TEXT NOT NULL,
  status TEXT DEFAULT 'active', -- active, suspended, former
  plot_size DECIMAL,
  production_est DECIMAL,
  join_date DATE DEFAULT CURRENT_DATE,
  contributions_status TEXT DEFAULT 'up_to_date'
);

-- Assemblées Générales et Réunions
CREATE TABLE IF NOT EXISTS meetings (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  meeting_type TEXT, -- AG, CA, Extraordinary
  meeting_date TIMESTAMP WITH TIME ZONE,
  agenda TEXT,
  minutes TEXT,
  status TEXT DEFAULT 'scheduled'
);

-- Marketplace B2B
CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT, -- Cacao, Anacarde, Café, Coton
  stock_tons DECIMAL DEFAULT 0,
  price_fob DECIMAL,
  quality_grade TEXT,
  image_url TEXT
);

-- Demandes de cotation
CREATE TABLE IF NOT EXISTS quotes (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  product_id UUID REFERENCES products(id),
  buyer_name TEXT,
  requested_qty DECIMAL,
  status TEXT DEFAULT 'pending', -- pending, negotiated, accepted, rejected
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);