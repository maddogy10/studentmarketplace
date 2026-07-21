import React, {useState} from 'react'
import styled from 'styled-components'

const ToggleContainer = styled.div`
        display: flex;
        align-items: center;
        gap: 12px;
        font-family: sans-serif;
    `
    const ToggleLabel = styled.span`
        font-size: 16px;
        color: #333;
    `
    const SwitchWrapper = styled.label`
        position: relative;
        display: inline-block;
        width: 32px;
        height: 16px;
        cursor: pointer;
    `
    const HiddenCheckbox = styled.input`
        opacity: 0;
        width: 0;
        height: 0;
        position: absolute;
        background-color: ${({$checked}) => ($checked ? 'hsl(var(--primary))' : '#fff')};
        &:checked {
        background-color: hsl(var(--input));
        transition: transform 0.3s ease;
        transform: translateX(12px);
        }
    `
    const SliderTrack = styled.div`
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: ${({$checked}) => ($checked ? 'hsl(var(--primary))' : 'hsl(var(--input))')};
        border-radius: 34px;
        transform: ${({$checked}) => ($checked ? 'translateX(0)' : 'translateX(0)')};
        transition: background-color 0.3s ease;
    `
    const SliderThumb = styled.div`
        position: absolute;
        content: "";
        height: 14px;
        width: 14px;
        top: 1px;
        left: 1px;
        background-color: white;
        border-radius: 50%;
        transition: transform 0.3s ease;
        transform: ${({$checked}) => ($checked ? "translateX(16px)" : "translateX(0)")};
        box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        
    `
const ToggleSwitch = ({id, checked, onChange, label}) => {
    
  return (
    <ToggleContainer>
        {label && <ToggleLabel>{label}</ToggleLabel>}
        <SwitchWrapper htmlFor={id}>
            <HiddenCheckbox type="checkbox" id={id} checked={checked} onChange={(e) => {onChange(e.target.checked)}}/>
            <SliderTrack $checked={checked}>
                <SliderThumb $checked={checked}/>
            </SliderTrack>
        </SwitchWrapper>
    </ToggleContainer>
  )
}

export default ToggleSwitch