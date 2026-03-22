```bash
# 1. Клонировать репозиторий
git clone <repository-url>
cd crm-partners

# 2. Установить зависимости
npm install

# 3. Создать файл .env и указать URL сервера
echo "VUE_APP_API_URL=http://localhost:3001" > .env

# 4. Запустить JSON Server (в отдельном терминале)
npm run mock

# 5. Запустить dev-сервер (в другом терминале)
npm run serve

# 6. Открыть приложение
# http://localhost:8080