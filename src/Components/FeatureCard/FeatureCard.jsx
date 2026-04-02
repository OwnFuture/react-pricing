import React from 'react';
import { CircleCheckBig } from 'lucide-react';


const FeatureCard = ({feature}) => {
    return (
        <div className='p-2'>
            <p className='flex gap-2'><CircleCheckBig></CircleCheckBig>{feature}</p>
        </div>
    );
};

export default FeatureCard;