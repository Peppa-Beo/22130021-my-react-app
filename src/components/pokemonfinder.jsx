import React, { useState, useEffect } from 'react';

// Dùng một biến để lưu tên Pokémon cuối cùng được tìm kiếm (mặc định là 'pikachu')
const DEFAULT_POKEMON = 'Pikachu';

function PokemonFinder() {
    // 1. STATE MANAGEMENT
    const [pokemonInput, setPokemonInput] = useState(DEFAULT_POKEMON); // Tên nhập vào
    const [pokemonData, setPokemonData] = useState(null); // Dữ liệu Pokémon
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // 2. FETCH FUNCTION (Thực hiện gọi API)
    const fetchPokemon = async (name) => {
        setLoading(true);
        setError(null);
        setPokemonData(null); // Xóa dữ liệu cũ khi tìm kiếm mới

        const url = `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`;

        try {
            const response = await fetch(url);
            if (!response.ok) {
                // Thay thế throw new Error trong JS thuần
                throw new Error(`Không tìm thấy Pokémon ${name}!`);
            }
            const data = await response.json();
            setPokemonData(data); // Cập nhật state dữ liệu
        } catch (err) {
            // Cập nhật state lỗi
            setError(err.message);
        } finally {
            setLoading(false); // Kết thúc tải
        }
    };

    // 3. EFFECT HOOK (Thay thế cho document.addEventListener('DOMContentLoaded'))
    // Chỉ gọi API lần đầu tiên với tên mặc định
    useEffect(() => {
        fetchPokemon(DEFAULT_POKEMON);
    }, []); // [] đảm bảo chỉ chạy một lần khi component mount

    // 4. HANDLERS (Xử lý sự kiện)
    const handleInputChange = (e) => {
        // Cập nhật tên người dùng nhập vào ngay lập tức
        setPokemonInput(e.target.value);
    };

    const handleSearch = () => {
        // Gọi API khi người dùng nhấn nút hoặc nhấn Enter
        if (pokemonInput.trim()) {
            fetchPokemon(pokemonInput.trim());
        }
    };

    if (!pokemonData) return null;

    const { name, id, types, stats, sprites } = pokemonData;

    // 6. RENDER CHÍNH
    return (
        <div>
            <div className="pokemon-finder-widget">
                <div className="search-controls">
                    <input
                        type="text"
                        id="pokemon-name-input"
                        value={pokemonInput} // Giá trị được kiểm soát bởi state
                        onChange={handleInputChange} // Cập nhật state khi gõ
                        onKeyDown={(e) => { // Xử lý nhấn Enter
                            if (e.key === 'Enter') handleSearch();
                        }}
                        placeholder="Nhập tên Pokémon..."
                        disabled={loading}
                    />
                    <button onClick={handleSearch} disabled={loading}>
                        {loading ? 'Đang tìm...' : 'Tra cứu'}
                    </button>
                </div>

                <div className="pokemon-output">
                    {/* Hiển thị thông báo dựa trên state */}
                    {loading && <p>🔍 Đang tải dữ liệu...</p>}
                    {error && <p style={{ color: 'red' }}>❌ Lỗi: {error}</p>}
                </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: "center" }} className="pokemon-data">
                <div style={{ width: '200px', marginTop: "20px" }}>
                    <img
                        src={sprites.other.showdown.front_default}
                        alt={name}
                        style={{ width: '80px' }}
                    />
                    <div><strong>{name.toUpperCase()}</strong> </div>
                    <div><strong>ID:</strong> #{id}</div>
                    <div><strong>Element:</strong> {types[0].type.name.toUpperCase()}</div>
                </div>

                <div>

                    <p><strong>Stats</strong></p>
                    <ul>
                        {/* Lặp qua 3 chỉ số đầu tiên (cần key cho mỗi li) */}
                        {stats.slice(0, 3).map((stat, index) => (
                            <li key={index}>
                                {stat.stat.name.toUpperCase()}: {stat.base_stat}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default PokemonFinder;