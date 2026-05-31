/**
 * Hotel structure:
 * Floors 1-9: 10 rooms each (101-110, 201-210, ...)
 * Floor 10:   7 rooms (1001-1007)
 * Lift on left side; rooms numbered left to right.
 *
 * Travel time:
 *   Horizontal: 1 min per room gap
 *   Vertical:   2 min per floor gap
 */

function getRoomsForFloor(floor) {
  if (floor < 10) {
    return Array.from({ length: 10 }, (_, i) => floor * 100 + (i + 1));
  }
  return [1001, 1002, 1003, 1004, 1005, 1006, 1007];
}

function getAllRooms() {
  const rooms = {};
  for (let f = 1; f <= 10; f++) {
    getRoomsForFloor(f).forEach(r => {
      rooms[r] = { id: r, floor: getFloor(r), position: getPosition(r), status: 'free' };
    });
  }
  return rooms;
}

function getFloor(roomNum) {
  return roomNum >= 1001 ? 10 : Math.floor(roomNum / 100);
}

function getPosition(roomNum) {
  return roomNum >= 1001 ? roomNum - 1000 : roomNum % 100;
}

function travelTime(roomList) {
  if (roomList.length <= 1) return 0;
  const sorted = [...roomList].sort((a, b) => {
    const fa = getFloor(a), fb = getFloor(b);
    return fa !== fb ? fa - fb : getPosition(a) - getPosition(b);
  });
  const first = sorted[0];
  const last = sorted[sorted.length - 1];
  const vertical = Math.abs(getFloor(last) - getFloor(first)) * 2;
  const horizontal = Math.abs(getPosition(last) - getPosition(first));
  return vertical + horizontal;
}

function findBestRooms(n, hotelState) {
  const freeRooms = Object.entries(hotelState)
    .filter(([, room]) => room.status === 'free')
    .map(([, room]) => room.id);

  if (freeRooms.length < n) return null;

  // Group free rooms by floor
  const byFloor = {};
  freeRooms.forEach(r => {
    const f = getFloor(r);
    if (!byFloor[f]) byFloor[f] = [];
    byFloor[f].push(r);
  });

  let best = null;
  let bestTime = Infinity;

  // Try single-floor allocations first
  for (const [, fRooms] of Object.entries(byFloor)) {
    if (fRooms.length >= n) {
      const sorted = [...fRooms].sort((a, b) => getPosition(a) - getPosition(b));
      for (let i = 0; i <= sorted.length - n; i++) {
        const candidate = sorted.slice(i, i + n);
        const t = travelTime(candidate);
        if (t < bestTime) {
          bestTime = t;
          best = candidate;
        }
      }
    }
  }

  if (best) return { rooms: best, time: bestTime };

  // Multi-floor allocation
  const floors = Object.keys(byFloor).map(Number).sort((a, b) => a - b);
  let bestMulti = null;
  let bestMultiTime = Infinity;

  function search(floorIdx, chosen) {
    if (chosen.length === n) {
      const t = travelTime(chosen);
      if (t < bestMultiTime) {
        bestMultiTime = t;
        bestMulti = [...chosen];
      }
      return;
    }
    if (floorIdx >= floors.length) return;
    const remaining = n - chosen.length;
    const fRooms = [...byFloor[floors[floorIdx]]].sort((a, b) => getPosition(a) - getPosition(b));

    for (let take = 0; take <= Math.min(fRooms.length, remaining); take++) {
      const added = take === 0 ? chosen : [...chosen, ...fRooms.slice(0, take)];
      search(floorIdx + 1, added);
    }
  }

  search(0, []);

  if (bestMulti) return { rooms: bestMulti, time: bestMultiTime };
  return null;
}

module.exports = { getAllRooms, getRoomsForFloor, findBestRooms, getFloor, getPosition };
