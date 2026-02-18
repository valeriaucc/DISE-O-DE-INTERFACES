export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 p-6">
      <main className="w-full flex justify-center">
        {/* Card exact-fit: width, order and spacing matched to the provided image */}
        <article className="w-80 bg-white rounded-2xl overflow-hidden shadow-md border-2 border-red-400 ring-2 ring-red-100">
          {/* Top image: full width, fixed height, cropped like the reference */}
          <img
            src="https://static.vecteezy.com/system/resources/previews/001/882/528/non_2x/beautiful-landscape-pine-forest-with-mesmerizing-mountain-views-free-vector.jpg"
            alt="Red Heaven"
            className="w-full h-40 object-cover"
          />

          {/* Content block */}
          <div className="p-5">
            <h2 className="text-xl font-semibold text-zinc-900">Red Heaven</h2>
            <p className="mt-3 text-sm text-zinc-600 leading-6">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatibus quia,
              nulla! Maiores et perferendis eaque, exercitationem praesentium nihil.
            </p>

            <div className="mt-5 flex gap-3">
              <span className="inline-flex items-center rounded-full bg-red-500 px-3 py-1 text-sm font-semibold text-white">
                #tailwind
              </span>
              <span className="inline-flex items-center rounded-full bg-red-500 px-3 py-1 text-sm font-semibold text-white">
                #frontendeverything
              </span>
            </div>
          </div>
        </article>
      </main>
    </div>
  );
}
