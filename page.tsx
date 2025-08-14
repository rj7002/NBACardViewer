"use client";
import PlayerCard from "./PlayerCard"
import React from "react"
import Header from "./Header";
export default function Page() {
  type Player = {
    name: string
      url: string
      team: string
      points: number
      assists : number
      rebounds: number
  }
  let players: Player[] = [
    {
      name: "LeBron James",
      url: "https://a.espncdn.com/i/headshots/nba/players/full/1966.png",
      team: "Los Angeles Lakers",
      points: 25.6,
      assists: 5.4,
      rebounds: 7.8,
    },
    {
      name: "Stephen Curry",
      url: "https://cdn.nba.com/headshots/nba/latest/1040x760/201939.png",
      team: "Golden State Warriors",
      points: 25.6,
      assists: 5.4,
      rebounds: 7.8,
    },
    {
      name: "Kevin Durant",
      url: "https://cdn.nba.com/headshots/nba/latest/1040x760/201142.png",
      team: "Phoenix Suns",
      points: 26.0,
      assists: 5.0,
      rebounds: 6.6,
    },
    {
      name: "Giannis Antetokounmpo",
      url: "https://cdn.nba.com/headshots/nba/latest/1040x760/203507.png",
      team: "Milwaukee Bucks",
      points: 29.5,
      assists: 5.7,
      rebounds: 11.0,
    },
    {
      name: "Luka Dončić",
      url: "https://cdn.nba.com/headshots/nba/latest/1040x760/1629029.png",
      team: "Dallas Mavericks",
      points: 32.4,
      assists: 8.1,
      rebounds: 8.6,
    },
    {
      name: "Jayson Tatum",
      url: "https://cdn.nba.com/headshots/nba/latest/1040x760/1628369.png",
      team: "Boston Celtics",
      points: 27.2,
      assists: 4.9,
      rebounds: 8.1,
    },
    {
      name: "Joel Embiid",
      url: "https://cdn.nba.com/headshots/nba/latest/1040x760/203954.png",
      team: "Philadelphia 76ers",
      points: 30.6,
      assists: 4.2,
      rebounds: 10.8,
    },
    {
      name: "Shai Gilgeous-Alexander",
      url: "https://cdn.nba.com/headshots/nba/latest/1040x760/1628983.png",
      team: "Oklahoma City Thunder",
      points: 30.1,
      assists: 6.2,
      rebounds: 5.5,
    }
  ];
  let playerCards = players.map(p=> {
    return <PlayerCard
        name={p.name}
        url={p.url}
        team={p.team}
        points={p.points}
        assists={p.assists}
        rebounds={p.rebounds}
        // onClick={()=>handleClick(p)}
    />
  })
  return(
    <>
      {/* {showCard && <p>You clicked on {selectedPlayer?.name}</p>} */}
              <Header/>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-8 max-w-7xl mx-auto">{playerCards}</div>
    </>
  )
}