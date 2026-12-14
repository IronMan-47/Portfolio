from fastapi.testclient import TestClient

from backend.main import app

client = TestClient(app)


def test_health_check():
    response = client.get("/api/health")
    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "ok"
    assert payload["service"] == "adit-prasad-portfolio-api"


def test_portfolio_snapshot():
    response = client.get("/api/portfolio")
    assert response.status_code == 200
    payload = response.json()
    assert payload["profile"]["name"] == "Adit Prasad"
    assert len(payload["projects"]) == 5
    assert len(payload["skills"]) == 5
    assert len(payload["achievements"]) == 4


def test_projects_endpoints():
    list_res = client.get("/api/projects")
    assert list_res.status_code == 200
    assert list_res.json()[0]["id"] == "nova"

    nova_res = client.get("/api/projects/nova")
    assert nova_res.status_code == 200
    assert nova_res.json()["shortTitle"] == "N.O.V.A v2.0"

    missing_res = client.get("/api/projects/non-existent")
    assert missing_res.status_code == 404


def test_skills_filtering():
    res_all = client.get("/api/skills")
    assert res_all.status_code == 200
    assert len(res_all.json()) == 5

    res_ai = client.get("/api/skills", params={"category": "ai-ml", "applied_only": "true"})
    assert res_ai.status_code == 200
    ai_group = res_ai.json()[0]
    assert ai_group["id"] == "ai-ml"
    assert all(skill["tier"] == "verified" for skill in ai_group["skills"])
    assert len(ai_group["skills"]) == 7

    res_invalid = client.get("/api/skills", params={"category": "unknown"})
    assert res_invalid.status_code == 404


def test_resume_download():
    response = client.get("/api/resume")
    assert response.status_code == 200
    assert response.headers["content-type"] == "application/pdf"
    assert len(response.content) > 1000
