import env from "@/config/env";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Workspace",
    description: "Your workspace to manage notes and tasks.",
    openGraph: {
        title: "Workspace | NexNotes",
        description: "Manage your notes and tasks in your NexNotes workspace.",
        url: `${env.Frontend_URL}/app`,
        siteName: "NexNotes",
        images: [
            {
                url: "/apps/web/public/images/Login_Page.png",
                height: 1280,
                width: 1024,
            },
        ],
        type: "website",
    },
};

const page = () => {
    return <div>Page</div>;
};

export default page;
