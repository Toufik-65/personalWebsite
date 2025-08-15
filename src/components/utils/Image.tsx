interface Props {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}

const Image = ({ src, alt, width, height, className }: Props) => {
  const basePath = import.meta.env.VITE_APP_BASE_PATH;
  return (
    <img
      src={`${basePath}${src}`}
      alt={alt}
      className={className ? className : ""}
      width={width}
      height={height}
      loading="lazy"
    />
  );
};

export default Image;
