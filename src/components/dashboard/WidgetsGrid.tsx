'use client'
import { useAppSelector } from '@/src/app/hooks'

import { SimpleWidget } from './SimpleWidget'
import { FaShoppingCart } from 'react-icons/fa';

export const WidgetsGrid = () => {

    const count = useAppSelector(state => state.counter.count);

    const props = {
        title: 'Contador',
        label: `${count}`,
        subTitle: 'Products on Cart',
        icon: <FaShoppingCart size={50} className="text-blue-300"/>,
        href: `/dashboard/counter`,
    }

    return (
        <div className="flex flex-wrap p-2 m-2 items-center justify-center">
            <SimpleWidget {...props}/>
            {/* <SimpleWidget /> */}
        </div>
    )
}

