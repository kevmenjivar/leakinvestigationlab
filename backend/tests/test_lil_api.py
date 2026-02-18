"""Backend API tests for LIL (Leak Investigation Laboratories)"""
import pytest
import requests
import os

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')


class TestHealthAndRoot:
    """Health and root endpoint tests"""

    def test_api_root(self):
        response = requests.get(f"{BASE_URL}/api/")
        assert response.status_code == 200
        data = response.json()
        assert "message" in data

    def test_api_root_message(self):
        response = requests.get(f"{BASE_URL}/api/")
        data = response.json()
        assert "LIL" in data["message"] or "running" in data["message"]


class TestContactSubmission:
    """Contact form POST and GET endpoint tests"""

    def test_submit_contact_minimal(self):
        """POST /api/contact with required fields only"""
        data = {
            "name": "TEST_John Doe",
            "email": "test_john@example.com",
        }
        response = requests.post(f"{BASE_URL}/api/contact", data=data)
        assert response.status_code == 200
        result = response.json()
        assert result.get("success") is True
        assert "id" in result

    def test_submit_contact_full(self):
        """POST /api/contact with all fields"""
        data = {
            "name": "TEST_Jane Smith",
            "company": "Test Corp",
            "email": "test_jane@example.com",
            "phone": "+1 555 000 0000",
            "project_location": "New York, NY",
            "building_type": "Commercial Office",
            "services_needed": "Field Testing",
            "message": "This is a test message from automated testing",
        }
        response = requests.post(f"{BASE_URL}/api/contact", data=data)
        assert response.status_code == 200
        result = response.json()
        assert result.get("success") is True
        assert "id" in result
        assert "message" in result

    def test_submit_contact_missing_name(self):
        """POST /api/contact missing required name field"""
        data = {
            "email": "test@example.com",
        }
        response = requests.post(f"{BASE_URL}/api/contact", data=data)
        # FastAPI should return 422 for missing required form field
        assert response.status_code == 422

    def test_submit_contact_missing_email(self):
        """POST /api/contact missing required email field"""
        data = {
            "name": "TEST_NoEmail",
        }
        response = requests.post(f"{BASE_URL}/api/contact", data=data)
        assert response.status_code == 422

    def test_get_contact_submissions(self):
        """GET /api/contact returns list of submissions"""
        response = requests.get(f"{BASE_URL}/api/contact")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)

    def test_contact_submission_persisted(self):
        """Verify that a submitted contact is persisted and retrievable"""
        unique_name = "TEST_Persistence Check"
        post_data = {
            "name": unique_name,
            "email": "test_persist@example.com",
            "message": "Persistence test",
        }
        post_response = requests.post(f"{BASE_URL}/api/contact", data=post_data)
        assert post_response.status_code == 200
        submission_id = post_response.json()["id"]

        # Verify via GET
        get_response = requests.get(f"{BASE_URL}/api/contact")
        assert get_response.status_code == 200
        submissions = get_response.json()
        ids = [s["id"] for s in submissions]
        assert submission_id in ids

    def test_get_submissions_no_id_field(self):
        """GET /api/contact should not expose MongoDB _id"""
        response = requests.get(f"{BASE_URL}/api/contact")
        assert response.status_code == 200
        for submission in response.json():
            assert "_id" not in submission
