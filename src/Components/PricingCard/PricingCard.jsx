import React from 'react';
import FeatureCard from '../FeatureCard/FeatureCard';

const PricingCard = ({pricing}) => {
    console.log(pricing);
    return (
        <div className='border bg-indigo-600 rounded-2xl p-4'>
            <div className='space-y-2'>
                <h3 className='text-4xl'>{pricing.name}</h3>
                <h4 className='text-3xl'>$ {pricing.price}</h4>
            </div>
            <div className='mt-3'>
                <p className='mb-5'>{pricing.description}</p>
                {
                    pricing.features.map((feature,index)=><FeatureCard key={index} feature={feature}></FeatureCard>)
                }
            </div>
        </div>
    );
};

export default PricingCard;