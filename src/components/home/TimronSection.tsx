export function TimronSection() {
  return (
    <section
      className="py-16"
      dir="rtl"
      style={{
        width: '100vw',
        position: 'relative',
        left: '50%',
        right: '50%',
        marginLeft: '-50vw',
        marginRight: '-50vw',
      }}
    >
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 px-8 md:px-16 lg:px-24">
        {/* Right side (RTL first): Title and description */}
        <div className="flex flex-col items-start text-right max-w-md">
          <h2
            className="text-5xl md:text-6xl font-bold text-foreground mb-6"
            style={{ fontFamily: 'serif' }}
          >
            תמרון
          </h2>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Lorem ipsum dolor sit amet consectetur. Viverra arcu vivamus
            pellentesque amet urna mauris ultrices commodo ac. Ornare in sed nibh
            lacus odio in quis diam. Euismod feugiat eget magna condimentum
            tincidunt nisi nibh. Aliquam mauris nec nulla ipsum nunc sit odio.
          </p>
        </div>

        {/* Vertical separator line */}
        <div className="hidden md:block w-px h-64 bg-gray-400" />

        {/* Left side (RTL second): Images grid */}
        <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
          {[1, 2, 3, 4].map((num) => (
            <div
              key={num}
              className="w-40 h-28 md:w-52 md:h-36 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 text-sm font-medium border border-gray-300"
            >
              Replace me with image {num}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
