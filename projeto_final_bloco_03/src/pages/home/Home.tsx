function Home() {
  return (
    <section className="bg-gray-100 min-h-screen">
        <div className="container mx-auto px-4 py-16 lg:py-24">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                <div className="lg:w-1/2 text-center lg:text-left">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-green-900 leading-tight mb-4">
                            Sua Saúde, Nossa Prioridade.
                        </h1>
                        <p className="text-lg sm:text-xl text-gray-700 mb-8 max-w-lg lg:max-w-none mx-auto">
                            Encontre uma ampla variedade de medicamentos, produtos de bem-estar
                            para cuidar de você e sua família.
                        </p>

                        <div className="flex justify-center lg:justify-start gap-4">
                            <button className="bg-green-700 text-white font-semibold py-3 px-6 rounded-full shadow-lg hover:bg-green-800 transition transform hover:scale-105">
                                Compre Agora</button>
                        </div>
                </div>
                        <div className="lg:w-1/2 mt-8 lg:mt-0">
                            <img
                            src="https://media.istockphoto.com/id/1456595339/pt/vetorial/pharmacy.jpg?s=612x612&w=0&k=20&c=cOH-K472LJ2eQnEl4CoPbvEjF29QlYuqNM0zZUkZxqg="
                            alt="Farmacêutico ajudando um cliente"
                            className="rounded-3xl shadow-2xl w-full h-auto object-cover"
                            />
                        </div>
            </div>
        </div>
    </section>
  );
}
export default Home;