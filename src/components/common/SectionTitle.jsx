function SectionTitle({ eyebrow, title, description, align = "left" }) {
  const isCenter = align === "center";

  return (
    <div className={isCenter ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p className="mb-3 text-sm font-extrabold uppercase text-orange-700">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="heading-font text-3xl font-extrabold leading-tight text-stone-950 sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-stone-700 sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export default SectionTitle;
