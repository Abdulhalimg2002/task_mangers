import React, { type TextareaHTMLAttributes } from "react";

interface IProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, IProps>(
  ({ ...rest }, ref) => {
    return (
      <textarea
        ref={ref}
        className=" border border-white shadow-md text-white  rounded-lg px-3 py-3 text-md w-full placeholder:text-white"
        rows={6}
        {...rest}
      />
    );
  }
);

export default Textarea;
