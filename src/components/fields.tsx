// Copyright 2026 Axiumine
//
// Added in the Axiumine fork of RedisGrafana/grafana-redis-datasource.
// Licensed under the Apache License, Version 2.0. See LICENSE.

import React, { ComponentProps, FormEvent, useId } from 'react';
import { SelectableValue } from '@grafana/data';
import { Combobox, ComboboxOption, InlineField, InlineSwitch, Input, SecretInput } from '@grafana/ui';

/**
 * The labelled controls of both editors.
 *
 * Widths are counted in the 16px steps the editors have always used (`width-8` is 128px), while
 * `InlineField` and `Input` count in 8px steps, hence the factor.
 */
const STEP = 2;

/**
 * Properties every field shares
 */
interface FieldProps {
  label: string;
  labelWidth: number;
  tooltip?: string;
}

/**
 * Text or number input
 */
type TextFieldProps = FieldProps &
  Omit<ComponentProps<typeof Input>, 'width' | 'id'> & {
    inputWidth?: number;
  };

export const TextField = ({ label, labelWidth, tooltip, inputWidth = 12, className, ...input }: TextFieldProps) => {
  const id = useId();

  return (
    <InlineField label={label} labelWidth={labelWidth * STEP} tooltip={tooltip} className={className}>
      <Input {...input} id={id} width={inputWidth * STEP} />
    </InlineField>
  );
};

/**
 * On/off switch
 */
type SwitchFieldProps = FieldProps & {
  checked: boolean;
  onChange: (event: FormEvent<HTMLInputElement>) => void;
};

export const SwitchField = ({ label, labelWidth, tooltip, checked, onChange }: SwitchFieldProps) => {
  const id = useId();

  return (
    <InlineField label={label} labelWidth={labelWidth * STEP} tooltip={tooltip}>
      <InlineSwitch id={id} value={checked} onChange={onChange} />
    </InlineField>
  );
};

/**
 * Secret that is only ever sent to the backend
 */
type SecretFieldProps = FieldProps &
  Omit<ComponentProps<typeof SecretInput>, 'width' | 'id'> & {
    inputWidth: number;
  };

export const SecretField = ({ label, labelWidth, tooltip, inputWidth, ...input }: SecretFieldProps) => {
  const id = useId();

  return (
    <InlineField label={label} labelWidth={labelWidth * STEP} tooltip={tooltip}>
      <SecretInput {...input} id={id} width={inputWidth * STEP} />
    </InlineField>
  );
};

/**
 * One option out of a list
 */
type SelectFieldProps<T extends string> = FieldProps & {
  options: Array<SelectableValue<T>>;
  value?: T;
  onChange: (option: ComboboxOption<T>) => void;

  /**
   * In 8px steps.
   */
  width?: number;
};

export function SelectField<T extends string>({
  label,
  labelWidth,
  tooltip,
  options,
  value,
  onChange,
  width = 30,
}: SelectFieldProps<T>) {
  const id = useId();

  return (
    <InlineField label={label} labelWidth={labelWidth * STEP} tooltip={tooltip}>
      <Combobox<T>
        width={width}
        id={id}
        options={options as Array<ComboboxOption<T>>}
        value={value ?? null}
        onChange={onChange}
      />
    </InlineField>
  );
}
