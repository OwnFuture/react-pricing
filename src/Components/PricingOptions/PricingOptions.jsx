import React from 'react';
import { use } from "react";
import PricingCard from '../PricingCard/PricingCard';
import DaisyCard from '../DaisyCard/DaisyCard';

const PricingOptions = ({pricingPromise}) => {

    const pricingData=use(pricingPromise);
    return (
        <div>
            <h2 className='text-5xl text-center mt-18'>Get Our Membership</h2>
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-20'>
                {
                    pricingData.map(pricing=><DaisyCard key={pricing.id} pricing={pricing}></DaisyCard>)
                }
            </div>
        </div>
    );
};

export default PricingOptions;