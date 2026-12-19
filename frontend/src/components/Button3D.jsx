import { forwardRef } from "react";

/** Glossy 3D pill button with a pressable edge. variant: "primary" | "soft" | "hot" */
const Button3D = forwardRef(function Button3D({ variant = "primary", size, className = "", children, ...rest }, ref) {
  return (
    <button
      ref={ref}
      type="button"
      className={`btn3d btn-${variant} ${size === "small" ? "small" : ""} ${className}`}
      {...rest}
    >
      <span className="btn3d-face">{children}</span>
    </button>
  );
});

export default Button3D;
