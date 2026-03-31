import { Field, FieldHint, FieldLabel, FieldRow, PasswordInput } from '@rocket.chat/fuselage';
import type { EventHandler, ReactElement, SyntheticEvent } from 'react';
import { useState } from 'react';

import ResetSettingButton from '../ResetSettingButton';
import type { SettingInputProps } from './types';

type PasswordSettingInputProps = SettingInputProps<string | number | readonly string[] | undefined>;

function PasswordSettingInput({
	_id,
	label,
	value,
	hint,
	placeholder,
	readonly,
	autocomplete,
	disabled,
	required,
	hasResetButton,
	onChangeValue,
	onResetButtonClick,
}: PasswordSettingInputProps): ReactElement {
	const [isFocused, setIsFocused] = useState(false);

	const handleChange: EventHandler<SyntheticEvent<HTMLInputElement>> = (event) => {
		onChangeValue?.(event.currentTarget.value);
	};

	const handleFocus = () => setIsFocused(true);
	const handleBlur = () => setIsFocused(false);

	return (
		<Field>
			<FieldRow>
				<FieldLabel htmlFor={_id} title={_id} required={required}>
					{label}
				</FieldLabel>
				{hasResetButton && <ResetSettingButton onClick={onResetButtonClick} />}
			</FieldRow>
			<FieldRow style={{ position: 'relative' }}>
				{isFocused && !value && (placeholder || 'Enter password') && (
					<div style={{
						position: 'absolute',
						top: '-24px',
						left: '0',
						fontSize: '12px',
						color: '#9ca3af',
						fontWeight: '500',
						transition: 'all 0.2s ease',
						pointerEvents: 'none',
					}}>
						💡 {placeholder || 'Enter password'}
					</div>
				)}
				<PasswordInput
					id={_id}
					value={value}
					placeholder={isFocused ? '' : (placeholder || 'Enter password')}
					disabled={disabled}
					readOnly={readonly}
					autoComplete={autocomplete === false ? 'new-password' : undefined}
					onChange={handleChange}
					onFocus={handleFocus}
					onBlur={handleBlur}
				/>
			</FieldRow>
			{hint && <FieldHint>{hint}</FieldHint>}
		</Field>
	);
}

export default PasswordSettingInput;
