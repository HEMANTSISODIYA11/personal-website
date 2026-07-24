/** Page-width wrapper: comfortable reading measure with responsive gutters. */
export function Container({
  children,
  wide = false,
}: {
  children: React.ReactNode;
  /** `wide` for grids/timelines; default width is tuned for reading. */
  wide?: boolean;
}) {
  return (
    <div className={`mx-auto w-full px-5 sm:px-8 ${wide ? "max-w-5xl" : "max-w-3xl"}`}>
      {children}
    </div>
  );
}
