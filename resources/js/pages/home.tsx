import { Head, router } from "@inertiajs/react";
import { usePage } from "@inertiajs/react";
import { type SharedData } from '@/types';
import { useEffect } from "react";
import { Spinner } from "@/components/ui/spinner";
import { time } from "console";

export default function Home() {
    const { auth } = usePage<SharedData>().props;

    useEffect(() => {
        if (auth.user) {
            router.visit('/dashboard');
        } else {
            router.visit('/login');
        }
    }, [auth.user]);
    return (
        <>
            <Head title="Home" >
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
                    rel="stylesheet"
                />
            </Head>
            <div className="flex min-h-screen flex-col items-center bg-[#FDFDFC] p-6 text-[#1b1b18] lg:justify-center lg:p-8 dark:bg-[#0a0a0a]">
                <Spinner color="#FF4433" className="size-12" />
            </div>
        </>
    );
}