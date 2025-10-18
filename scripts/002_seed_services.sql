-- Insert sample services
INSERT INTO public.services (name, description, category, base_price, is_active) VALUES
  ('Brøyting - Liten oppkjørsel', 'Brøyting av oppkjørsel opp til 50m²', 'service', 800.00, true),
  ('Brøyting - Stor oppkjørsel', 'Brøyting av oppkjørsel over 50m²', 'service', 1500.00, true),
  ('Salting', 'Salting av oppkjørsel og gangveier', 'service', 500.00, true),
  ('Måking - Gangveier', 'Manuell måking av gangveier og trapper', 'service', 600.00, true),
  ('Komplett vinterpakke', 'Brøyting, salting og måking', 'service', 2500.00, true),
  ('Minigraver - Dag', 'Leie av minigraver med fører, per dag', 'machine', 5000.00, true),
  ('Hjullaster - Dag', 'Leie av hjullaster med fører, per dag', 'machine', 7000.00, true),
  ('Snøfreser - Dag', 'Leie av snøfreser med fører, per dag', 'machine', 4000.00, true)
ON CONFLICT DO NOTHING;
