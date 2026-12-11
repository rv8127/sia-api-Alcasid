const { createClient } = require('@supabase/supabase-js');
require("dotenv");

const supabaseURL = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

if(!supabaseURL || !supabaseKey) {
    throw new Error('Supabase credentials are missing');

}

const supabase = createClient(supabaseURL, supabaseKey);

module.exports = supabase;