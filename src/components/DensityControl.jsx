import { useDispatch, useSelector } from "react-redux"
import { selectTableDensity, setTableDensity } from "../features/ui/uiSlice"

function DensityControl() {
  const dispatch = useDispatch()
  const density = useSelector(selectTableDensity)

  return (
    <label>
      Densité des tableaux{" "}
      <select
        value={density}
        onChange={(event) => dispatch(setTableDensity(event.target.value))}
      >
        <option value="comfortable">Confortable</option>
        <option value="compact">Compact</option>
      </select>
    </label>
  )
}

export default DensityControl