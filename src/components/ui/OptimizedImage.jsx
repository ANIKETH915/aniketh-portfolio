import { memo } from "react";

const OptimizedImage = memo(function OptimizedImage({
  src,
  alt,
  className = "",
  loading = "lazy",
  decoding = "async",
  fetchPriority,
  draggable = false,
  ...rest
}) {
  if (!src) return null;

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      draggable={draggable}
      {...rest}
    />
  );
});

export default OptimizedImage;
