import React, { useState } from 'react';

export function useInput(type: string) {
  const [value, setValue] = useState('');
  const input = (
    <input
      value={value}
      onChange={(e) => setValue(e.target.value)}
      type={type}
    />
  );
  return [value, input];
}

export function useTextArea() {
  const [value, setValue] = useState('');
  const input = (
    <textarea
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
  return [value, input];
}

