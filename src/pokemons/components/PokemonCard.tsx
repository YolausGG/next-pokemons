import Link from "next/link"
import Image from "next/image";
import { SimplePokemon } from '../interfaces/simple-pokemon';
import { IoHeartOutline } from "react-icons/io5";

interface Props {
    pokemon: SimplePokemon
}

export const PokemonCard = ({ pokemon }: Props) => {

    const { id, name } = pokemon
    return (
        <div className="mx-auto right-0 mt-2 w-60">
            <div className="bg-white rounded overflow-hidden shadow-lg">
                <div className="flex flex-col items-center justify-center text-center p-6 bg-amber-100 border-b">
                    <Image
                        key={id}
                        width={100}
                        height={80}
                        alt={`Image of the pokemon ${name}`}
                        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${id}.svg`}
                        priority={false}
                    />
                    <p className="pt-2 text-lg font-semibold text-black capitalize">{name}</p>
                    <div className="mt-5">
                        <Link
                            href={`/dashboard/pokemons/${name}`}
                            className="border rounded-full py-2 px-4 text-xs font-semibold text-black hover:scale-3d"
                        >
                            More Info
                        </Link>
                    </div>
                </div>
                <div className="border-b">
                    <Link href="/dashboard/main" className="flex items-center px-4 py-2 hover:bg-gray-100" >
                        <div className="text-red-600">
                            <IoHeartOutline />
                        </div>
                        <div className="pl-3">
                            <p className="text-sm font-medium text-gray-800 leading-none">
                                Add to favorites
                            </p>
                            <p className="text-xs text-gray-500">Is not favorite</p>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    )
}
