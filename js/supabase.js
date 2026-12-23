
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://uczujvmxrtezcxdiwbwo.supabase.co/rest/v1/';
const supabasePublishableKey = 'sb_publishable_dQ3XVzWU6cGR2mhTGb6WVQ_mgZgp...';

export const supabase = createClient(
    supabaseUrl,
    supabasePublishableKey
);
