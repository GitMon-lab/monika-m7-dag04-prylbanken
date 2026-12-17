// Steg 2 · Kontrollerade inputs: värdet i fältet kommer från state (props), inte från webbläsaren.
// UPPGIFT: Bygg ett <form className="filter" aria-label="Filtrera prylar" onSubmit={(e) => e.preventDefault()}> med:

//   - <label>Sök <input type="text" ...></label>             → onChange: onChange({ ...filter, sok: e.target.value })

//   - <label>Kategori <select> med <option value="Alla">Alla</option> och en <option> per kategori (map + key)</select></label>
//   - <label>Max pris per dag <input type="number" min={0} ...></label>
//        värde: filter.maxPris ?? ""     ändring: tom text = null, annars Number(text)
//   - <label className="filter__check"><input type="checkbox" checked={...}> Bara lediga</label>   (använd e.target.checked)
//   - <button type="button"> Rensa filter </button>          → onChange(tomtFilter)

// Varje input ska ha value (eller checked) från filter, och onChange som anropar onChange med ett NYTT objekt.
// Typer: ChangeEvent<HTMLInputElement> och ChangeEvent<HTMLSelectElement> (importera type ChangeEvent från react).
import type { Filter as FilterTyp } from '../types.ts'

type FilterProps = {
    filter: FilterTyp
    onChange: (filter: FilterTyp) => void
}

export default function Filter({ filter, onChange }: FilterProps) {
    void filter
    void onChange
    return null

    /*<div>
</div><form className="filter" aria-label="Filtrera prylar" onSubmit={(e) => e.preventDefault()}>
    <label>Kategori
     <select>
         <option value="Alla">Alla</option>
         <option> per kategori (map + key)</option>
    </select>
    </label>

    <label>Max pris per dag <input type="number" min={0} ...></input></label>

    </form>

    </div>*/
}
