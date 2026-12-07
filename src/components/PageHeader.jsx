export default function PageHeader({ eyebrow, title, children, image, imageAlt = '', imageCaption = null, titleClassName = '' }) {
  return (
    <section className="bg-brand-navy text-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`${image ? 'flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-12 py-12 sm:py-16' : 'grid lg:grid-cols-12 gap-8 items-end py-16 sm:py-24'} reveal`}
        >
          <div className={image ? 'lg:flex-1 lg:min-w-0' : 'lg:col-span-8'}>
            <p className="eyebrow !text-brand-green">{eyebrow}</p>
            <h1 className={`display !text-white mt-6 ${titleClassName || 'text-4xl sm:text-5xl lg:text-[4rem]'} ${image ? 'xl:whitespace-nowrap' : ''}`}>{title}</h1>
          </div>
          {image && (
            <figure className="relative w-full lg:w-[30%] lg:max-w-[360px] shrink-0 rounded-[1.75rem] overflow-hidden aspect-[4/3] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.55)] ring-1 ring-white/15">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt={imageAlt} className="w-full h-full object-cover" />
              {imageCaption && (
                <>
                  <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[rgb(2_8_60/0.85)] via-[rgb(2_8_60/0.45)] to-transparent" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">{imageCaption}</figcaption>
                </>
              )}
            </figure>
          )}
          {children && !image && (
            <p className="lg:col-span-4 text-lg text-brand-onDarkMuted leading-relaxed lg:pb-2">{children}</p>
          )}
        </div>
      </div>
      <div className="h-1 bg-brand-green" aria-hidden="true" />
    </section>
  );
}
