import React, { type TextareaHTMLAttributes } from "react";

interface IProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, IProps>(
  ({ ...rest }, ref) => {
    return (
      <textarea
        ref={ref}
        className="border-[1] border-gray-300 shadow-md  rounded-lg px-3 py-3 text-md w-full bg-transparent"
        rows={6}
        {...rest}
      />
    );
  }
);

export default Textarea;
