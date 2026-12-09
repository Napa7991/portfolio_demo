
const Home = () => {
    return (

        <div className="container flex flex-col-reverse md:flex-row justify-between items-center gap-4">
            <div className="left">
                <h1 className="text-5xl font-extrabold">Hey! I am <br /> Tailang Napa</h1>
                <p className="mt-4 text-lg text-gray-600 max-w-md">Hey is this me the time we are here for this universet that as a writer i am ahere we cn'at tod anything just d.</p>
                <div className="buttons mt-8 flex gap-4">
                    <button type="button" className=" w-40 px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold shadow-md hover:bg-blue-700 hover:-translate-y-0.5 transition">Learn more</button>
                    <button type="button" className="w-40 px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold shadow-md hover:bg-blue-700 hover:-translate-y-0.5 transition">Hire Me</button>
                </div>

            </div>
            <div className="right">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjlFTzu97-K1TA57qefKKrfCfPLk62T8_zRWrNIb9Izw&s=10" alt="Error finding image" className="rounded-full h-100 w-100" />
            </div>
        </div>


    )
}

export default Home