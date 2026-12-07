import type { LucideIcon } from 'lucide-react';


interface IconInputProps {
    type: string;
    placeholder: string;
    value: string;
    onChange: (value: string) => void;
    Icon: LucideIcon; // Pass the icon component as a prop
}

export function IconInput({ type, placeholder, value, onChange, Icon }: IconInputProps) {
    return (
        <div className='input-wrapper'>
            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                required
            />
            <Icon className='input-icon' size={20} />
        </div>
    ); 
}