import { supabase } from "./supabase";

async function test() {

    const { data, error } = await supabase.storage.listBuckets();

    if (error) {

        console.error(error);

        return;

    }

    console.log(data);

}

test();