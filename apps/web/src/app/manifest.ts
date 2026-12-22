import { MetadataRoute } from "next";

const manifest = (): MetadataRoute.Manifest => {
    return {
        name: "NexNotes",
        short_name: "NexNotes",
        description: "Smart workspace and notes management system.",
        start_url: "/app",
        scope: "/",
        display: "standalone",
        background_color: "#f3f4f6",
        theme_color: "#5d2bff",
        icons: [
            {
                src: "/images/favicon/favicon-192x192.png",
                sizes: "192x192",
                type: "image/png",
            },
            {
                src: "/images/favicon/favicon-512x512.png",
                sizes: "512x512",
                type: "image/png",
            },
        ],
        // screenshots: [
        //     {
        //         src: "/images/Register_Page.png",
        //         sizes: "1280x1024",
        //         type: "image/png",
        //         form_factor: "wide",
        //     },
        // ],
    };
};

export default manifest;
