<script setup lang="ts">
import { useForm, useField } from 'vee-validate'
import * as yup from 'yup'
import { useUserStore } from '@/stores/user'

const schema = yup.object({
  email: yup.string().required().email(),
  password: yup.string().required().min(6)
})

const { handleSubmit, isSubmitting } = useForm({ validationSchema: schema })
const { value: email, errorMessage: emailErr } = useField<string>('email')
const { value: password, errorMessage: passErr } = useField<string>('password')

const user = useUserStore()
const onSubmit = handleSubmit(async (v) => {
  // mock auth
  await new Promise(r => setTimeout(r, 400))
  user.login('mock-token', v.email)
})
</script>

<template>
  <form @submit.prevent="onSubmit" class="space-y-3">
    <div>
      <input v-model="email" placeholder="Email" />
      <small style="color:red">{{ emailErr }}</small>
    </div>
    <div>
      <input v-model="password" type="password" placeholder="Password" />
      <small style="color:red">{{ passErr }}</small>
    </div>
    <button :disabled="isSubmitting">Login</button>
  </form>
</template>
