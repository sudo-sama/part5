import { render, screen } from "@testing-library/react"
import userEvent from '@testing-library/user-event'
import Togglable from "../src/components/Togglable"

describe('<Togglable />', () => {
    beforeEach(() => {
        render(
            <Togglable buttonLabel='show...'>
                <div>togglable content</div>
            </Togglable>
        )
    })
    test('renders its childern', ()=>{
        screen.getByText('togglable content')
    })
    test('at the start childern are not visible', ()=>{
        const element = screen.getByText('togglable content')
        expect(element).not.toBeVisible()
    })
    test('after clicking button childern are displayed', async ()=> {
        const user = userEvent.setup()
        const button = screen.getByText('show...')
        await user.click(button)

        const element = screen.getByText('togglable content')
        expect(element).toBeVisible()
    })
    test('toggled content can be closed', async ()=>{
        const user = userEvent.setup()
        const button = screen.getByText('show...')
        await user.click(button)

        const cancelButton = screen.getByText('cancel')
        await user.click(cancelButton)

        const element = screen.getByText('togglable content')
        expect(element).not.toBeVisible()
    })
})