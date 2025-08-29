'use client';

import { ChangeEvent, ComponentProps } from 'react';
import { useFileInput } from './root';

type ControlProps = ComponentProps<'input'>;

export const Control = ({ multiple = false, ...rest }: ControlProps) => {
  const { id, onFilesSelected } = useFileInput();

  function handleFilesSelected(event: ChangeEvent<HTMLInputElement>) {
    if (!event?.target?.files?.length) {
      return;
    }

    const files = Array.from(event.target.files);

    onFilesSelected(files, multiple);
  }

  return (
    <input
      id={id}
      type="file"
      className="sr-only"
      multiple={multiple}
      onChange={handleFilesSelected}
      {...rest}
    />
  );
};
