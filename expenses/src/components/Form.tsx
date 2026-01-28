import type { Dispatch, SetStateAction } from "react"
import type { IExpense } from "../App"

export type TCategory = "food" | "transport" | "fun" | ""

export interface IFormDate extends  Omit<IExpense, "id">{
    
}

     interface IFormProps{
        formDate: IFormDate
        setFormDate: Dispatch<SetStateAction<IFormDate>> 
     }
        
    



export const Form = (
    {formDate, setFormDate}: IFormProps
) => {
    return (
        <div className="form">
            <input value={formDate.name}type="text" placeholder="Expense title" name="name"/>
            <input value={formDate.amount}type="number" placeholder="Amount" name="amount"/>
            <select value={formDate.category}name="category">
                <option value="">Select category</option>
                <option>Food</option>
                <option>Transport</option>
                <option>Fun</option>
            </select>
            <button>Add Expense</button>
        </div>
    )
}
