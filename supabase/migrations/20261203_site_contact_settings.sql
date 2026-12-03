-- Phone numbers shown on the public site, editable from Admin > Parametres.
--   whatsapp_number : WhatsApp buttons (floating button, event formulas)
--   store_phone     : phone shown in footer, contact, quote and order confirmation pages
-- Existing rows are left untouched.

insert into site_config (key, value, description)
select 'whatsapp_number', '058-749-5876', 'Numero des boutons WhatsApp du site'
where not exists (select 1 from site_config where key = 'whatsapp_number');

insert into site_config (key, value, description)
select 'store_phone', '058-749-5876', 'Numero de telephone affiche sur le site'
where not exists (select 1 from site_config where key = 'store_phone');
