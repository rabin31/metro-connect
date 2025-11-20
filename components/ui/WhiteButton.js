const WhiteButton = ({ title }) => {
    return (
        <button
            className="h-10 px-6 bg-white text-black rounded-md text-sm 
                       border-[0.5px] border-[#626262]
                       transition-all duration-200 ease-out
                       hover:shadow-md hover:scale-[1.02] hover:cursor-pointer"
        >
            {title}
        </button>
    );
};

export default WhiteButton;
