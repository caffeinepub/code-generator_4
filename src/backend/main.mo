import Principal "mo:core/Principal";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";

actor {
  type Project = {
    id : Nat;
    createdBy : Principal;
    name : Text;
    html : Text;
    css : Text;
    javascript : Text;
    createdAt : Time.Time;
  };

  module Project {
    public func compare(a : Project, b : Project) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  var nextProjectId = 1;
  let projects = Map.empty<Nat, Project>();

  public shared ({ caller }) func saveProject(name : Text, html : Text, css : Text, javascript : Text) : async Nat {
    let id = nextProjectId;
    let project : Project = {
      id;
      createdBy = caller;
      name;
      html;
      css;
      javascript;
      createdAt = Time.now();
    };
    projects.add(id, project);
    nextProjectId += 1;
    id;
  };

  public query ({ caller }) func getProject(id : Nat) : async Project {
    switch (projects.get(id)) {
      case (null) { Runtime.trap("Project does not exist") };
      case (?project) {
        if (project.createdBy != caller) {
          Runtime.trap("Unauthorized access");
        };
        project;
      };
    };
  };

  public query ({ caller }) func listMyProjects() : async [Project] {
    projects.values().toArray().filter(func(p) { p.createdBy == caller }).sort();
  };

  public shared ({ caller }) func deleteProject(id : Nat) : async () {
    switch (projects.get(id)) {
      case (null) { Runtime.trap("Project does not exist") };
      case (?project) {
        if (project.createdBy != caller) {
          Runtime.trap("You are not the creator of this project");
        };
        projects.remove(id);
      };
    };
  };
};
