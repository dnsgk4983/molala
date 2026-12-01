export function get_ending_type(game_data) {
    return Number(game_data?.affection || 0) >= 65 ? 'true' : 'normal';
}
