# Sistema de Cores UBPlay

Este documento explica como usar o sistema de cores personalizado do UBPlay em seu projeto React Native com Tailwind CSS.

## Estrutura do Sistema de Cores

O sistema de cores está organizado em três categorias principais:

### 1. Cores Personalizadas do UBPlay

Estas são as cores da marca UBPlay, disponíveis em modo claro e escuro:

- **ubplay-blue**: Azul principal da marca
- **ubplay-blue-dark**: Azul escuro
- **ubplay-green**: Verde principal
- **ubplay-green-light**: Verde claro
- **ubplay-purple**: Roxo principal
- **ubplay-purple-light**: Roxo claro
- **ubplay-orange**: Laranja principal
- **ubplay-orange-light**: Laranja claro
- **ubplay-red**: Vermelho principal
- **ubplay-yellow**: Amarelo principal

### 2. Cores de Estado

Para comunicar diferentes estados da aplicação:

- **success**: Para ações bem-sucedidas
- **warning**: Para avisos importantes
- **info**: Para informações gerais
- **error**: Para erros e ações destrutivas

### 3. Cores do Sistema

Cores padrão do tema que se adaptam ao modo claro/escuro:

- **primary**: Cor primária
- **secondary**: Cor secundária
- **accent**: Cor de destaque
- **muted**: Para elementos menos importantes
- **background**: Cor de fundo
- **foreground**: Cor do texto principal
- **border**: Cor das bordas

## Como Usar

### Em React Native com NativeWind

```tsx
// Cores de fundo
<View className="bg-ubplay-blue">
<View className="bg-success">
<View className="bg-primary">

// Cores de texto
<Text className="text-ubplay-green">
<Text className="text-error">
<Text className="text-foreground">

// Cores de borda
<View className="border border-ubplay-purple">
<View className="border-error">
```

### Exemplos Práticos

```tsx
// Botão de sucesso
<TouchableOpacity className="bg-success p-3 rounded-lg">
  <Text className="text-success-foreground font-semibold">Salvar</Text>
</TouchableOpacity>

// Card com cor da marca
<View className="bg-ubplay-blue p-4 rounded-lg">
  <Text className="text-white font-bold">UBPlay Card</Text>
</View>

// Alerta de erro
<View className="bg-error/10 border border-error p-3 rounded">
  <Text className="text-error">Erro: Verifique os dados</Text>
</View>

// Gradiente usando cores personalizadas
<LinearGradient 
  colors={['hsl(var(--ubplay-blue))', 'hsl(var(--ubplay-purple))']}
  className="p-4 rounded-lg"
>
  <Text className="text-white">Gradiente UBPlay</Text>
</LinearGradient>
```

### Modo Escuro

O sistema automaticamente adapta as cores quando o modo escuro está ativo. Para forçar o modo escuro:

```tsx
// No componente raiz
<View className="dark">
  {/* Todo o conteúdo aqui usará as cores do modo escuro */}
</View>
```

### Variações de Opacidade

Você pode usar variações de opacidade com qualquer cor:

```tsx
<View className="bg-ubplay-blue/20">  // 20% de opacidade
<View className="bg-success/50">      // 50% de opacidade
<Text className="text-error/80">      // 80% de opacidade
```

### Acessando Valores HSL Diretamente

Se precisar usar as cores em JavaScript/TypeScript:

```tsx
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  customElement: {
    backgroundColor: 'hsl(var(--ubplay-blue))',
    borderColor: 'hsl(var(--success))',
  }
});
```

## Boas Práticas

1. **Use cores semânticas**: Prefira `success`, `error`, `warning` para estados
2. **Mantenha consistência**: Use as cores da marca UBPlay para elementos principais
3. **Teste em ambos os modos**: Sempre verifique como as cores aparecem no modo claro e escuro
4. **Use opacidade**: Para criar variações sutis, use as classes de opacidade
5. **Cores de texto**: Sempre use as cores de foreground correspondentes para garantir contraste adequado

## Personalização

Para adicionar novas cores, edite:

1. `global.css` - Adicione as variáveis CSS nas seções `:root` e `.dark`
2. `tailwind.config.js` - Adicione as novas cores na configuração do Tailwind

### Exemplo de Nova Cor

```css
/* global.css */
:root {
  --ubplay-cyan: 180 100% 50%;
}

.dark {
  --ubplay-cyan: 180 100% 60%;
}
```

```javascript
// tailwind.config.js
ubplay: {
  // ... cores existentes
  cyan: 'hsl(var(--ubplay-cyan))'
}
```

Agora você pode usar: `bg-ubplay-cyan`, `text-ubplay-cyan`, etc.
