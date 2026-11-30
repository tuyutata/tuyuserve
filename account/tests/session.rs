//! 验证本地会话隔离、退出及账户根入口的真实实现归属。 / Verify local-session isolation, logout, and ownership of the actual implementation behind the account root entry point.

use time::OffsetDateTime;
use tuyu_account::{AccountService, ErrorKind, VerifiedAdministrator};
use uuid::Uuid;

fn identity(expires_at_millis: i64) -> VerifiedAdministrator {
    VerifiedAdministrator::new(
        Uuid::now_v7(),
        Some("测试管理员".to_owned()),
        format!("0x{}", "11".repeat(32)),
        "22".repeat(32),
        expires_at_millis,
    )
    .unwrap()
}

#[test]
fn local_session_keeps_product_and_installation_scope() {
    let installation_id = Uuid::now_v7();
    let service = AccountService::new("tuyubooking", installation_id).unwrap();
    let expires_at =
        i64::try_from(OffsetDateTime::now_utc().unix_timestamp_nanos() / 1_000_000 + 60_000)
            .unwrap();
    let session = service.login_verified(identity(expires_at)).unwrap();
    assert_eq!(session.product_id, "tuyubooking");
    assert_eq!(session.installation_id, installation_id);
    assert_eq!(service.require_session().unwrap(), session);
}

#[test]
fn logout_removes_only_the_local_session() {
    let service = AccountService::new("tuyufactory", Uuid::now_v7()).unwrap();
    let expires_at =
        i64::try_from(OffsetDateTime::now_utc().unix_timestamp_nanos() / 1_000_000 + 60_000)
            .unwrap();
    service.login_verified(identity(expires_at)).unwrap();
    service.logout().unwrap();
    assert_eq!(
        service.require_session().unwrap_err().kind,
        ErrorKind::NotAuthenticated
    );
}

// 账户根入口拥有真实服务和会话逻辑，保留原唯一公开合同。 / The account root entry point owns the actual service and session logic and retains the original sole public contract.
#[test]
fn account_entry_contains_service_error_and_session_implementation() {
    let root = std::path::Path::new(env!("CARGO_MANIFEST_DIR"));
    let source = std::fs::read_to_string(root.join("src/lib.rs")).unwrap();
    assert!(source.contains("pub struct AccountService"));
    assert!(source.contains("pub enum ErrorKind"));
    assert!(source.contains("struct SessionStore"));
    assert!(
        !source
            .lines()
            .any(|line| line.trim_start().starts_with("pub mod "))
    );
    for relative in ["src/service.rs", "src/error.rs", "src/session.rs"] {
        assert!(!root.join(relative).exists(), "{relative}");
    }
}
