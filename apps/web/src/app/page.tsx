"use client"
import Button from "@/components/common/Button";
import Header from "@/components/web/Navigation/Header";
import api from "@/config/api";

const Home = () => {
    const func = async () => {
        try {
            const res = await api.post("/auth/register");
            console.log(res.data);
        } catch (err) {
            console.log(err);
        }
    };
    return (
        <div className="flex flex-col flex-1 items-center justify-center font-sans">
            <Header></Header>
            <Button onClick={func}>B</Button>
        </div>
    );
};

export default Home;
