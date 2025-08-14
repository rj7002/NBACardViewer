import React from "react";

interface PlayerCardProps {
    name: string;
    url: string;
    team: string;
    points: string | number;
    assists: string | number;
    rebounds: string | number;
}

export default function PlayerCard(props: PlayerCardProps) {
    const [showCard, setShowCard] = React.useState(true);
    
    function handleClick() {
        setShowCard(prevShow => !prevShow);
    }

    return (
        <div 
            className="relative w-80 h-96 perspective-1000 hover:scale-105 mt-10 mb-20"
            onClick={handleClick}
        >
            <div 
                className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d ${
                    showCard ? 'rotate-y-0' : 'rotate-y-180'
                }`}
            >
                {/* Front of card */}
                <div className="absolute w-full backface-hidden bg-gradient-to-br from-blue-50 to-blue-100 hover:from-amber-50 hover:to-amber-100 border-2 border-blue-300 hover:border-amber-400 rounded-2xl p-4 m-2 shadow-xl hover:shadow-2xl transition-all duration-300">
                    <h1 className="text-center text-3xl font-bold text-gray-800 mt-4 mb-4 drop-shadow-sm">{props.name}</h1>
                    <img 
                        className="w-48 h-40 block mx-auto rounded-xl shadow-lg border-2 border-white" 
                        src={props.url} 
                        alt="player-img" 
                    />
                    <div className="mt-4 space-y-3">
                        <p className="text-lg bg-white bg-opacity-70 rounded-lg px-3 py-2 shadow-sm"><span className="font-bold text-blue-700">Team:</span> <span className="text-gray-700">{props.team}</span></p>
                        <p className="text-lg bg-white bg-opacity-70 rounded-lg px-3 py-2 shadow-sm"><span className="font-bold text-blue-700">PPG:</span> <span className="text-gray-700">{props.points}</span></p>
                        <p className="text-lg bg-white bg-opacity-70 rounded-lg px-3 py-2 shadow-sm"><span className="font-bold text-blue-700">APG:</span> <span className="text-gray-700">{props.assists}</span></p>
                        <p className="text-lg bg-white bg-opacity-70 rounded-lg px-3 py-2 shadow-sm"><span className="font-bold text-blue-700">RPG:</span> <span className="text-gray-700">{props.rebounds}</span></p>
                    </div>
                </div>

                {/* Back of card */}
                <div className="absolute w-full h-full backface-hidden bg-gradient-to-br from-gray-700 to-gray-800 border-2 border-gray-600 rounded-2xl p-4 rotate-y-180 shadow-xl">
                    <div className="flex flex-col items-center justify-center h-full text-white">
                        <h1 className="text-center text-3xl font-bold mb-5 text-blue-200 drop-shadow-sm">Player Stats</h1>
                        <div className="text-center space-y-4">
                            <p className="text-xl text-gray-300">Click to flip back</p>
                            <div className="bg-white bg-opacity-10 rounded-xl p-4 border border-white border-opacity-20 shadow-inner">
                                <p className="text-lg text-gray-200">Additional stats and information can be displayed here</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}