import { supabase } from '~/plugins/supabase'

export const useAuth = () => {
    const user = useState('user', () => null)

    if (process.client) {
        user.value = localStorage.getItem('user') || null
    }

    const logout = async () => {
        await supabase.auth.signOut()
        user.value = null
        if (process.client) localStorage.removeItem('user')
        navigateTo('/')
    }

    const login = (username) => {
        user.value = username
        if (process.client) localStorage.setItem('user', username)
    }

    return { user, login, logout }
}