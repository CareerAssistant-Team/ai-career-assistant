CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username VARCHAR(50) UNIQUE,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    email_verified BOOLEAN NOT NULL DEFAULT FALSE,
    account_status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE'
        CHECK (account_status IN ('ACTIVE', 'DISABLED', 'SUSPENDED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE user_auth (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    provider VARCHAR(20) NOT NULL
        CHECK (provider IN ('LOCAL', 'GOOGLE', 'GITHUB')),
    provider_user_id VARCHAR(255),
    password_hash VARCHAR(255),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT unique_user_provider
        UNIQUE(user_id, provider),

    CONSTRAINT unique_provider_identity
        UNIQUE(provider, provider_user_id),

    CONSTRAINT valid_authentication_data CHECK (
        (provider = 'LOCAL'
            AND password_hash IS NOT NULL
            AND provider_user_id IS NULL)
        OR
        (provider IN ('GOOGLE', 'GITHUB')
            AND provider_user_id IS NOT NULL
            AND password_hash IS NULL)
    )
);