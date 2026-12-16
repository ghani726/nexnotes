import Header from "@/components/web/Navigation/Header";

const NotFound = () => {
    return (
        <div className="flex flex-col flex-1 items-center justify-center font-sans">
            <Header></Header>
            Oops the page you were looking for is not found
        </div>
    );
};

export default NotFound;
